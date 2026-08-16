from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session
import models, schemas, crud, auth, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="E-commerce API with Auth")

class CartUpdate(BaseModel):
    product_id: int
    quantity: int

# ========== PUBLIC APIs ==========
@app.get("/products", response_model=list[schemas.Product])
def read_products(db: Session = Depends(database.get_db)):
    return crud.get_products(db)

@app.post("/products", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(database.get_db)):
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

# ========== AUTH APIs ==========
@app.post("/register", response_model=schemas.User)
def register(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = auth.get_user(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(email=user.email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(database.get_db)):
    user = auth.authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/me", response_model=schemas.User)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

# ========== PROTECTED APIs ==========
@app.post("/cart/add", response_model=schemas.CartItem)
def add_cart(item: schemas.CartItemCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    item.user_id = str(current_user.id) 
    return crud.add_to_cart(db, item)

@app.get("/cart", response_model=list[schemas.CartItem])
def read_cart(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    return crud.get_cart(db, str(current_user.id))

@app.put("/cart/update", response_model=schemas.CartItem)
def update_cart(item: CartUpdate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    existing = db.execute(
        select(models.CartItem).where(
            models.CartItem.user_id == str(current_user.id),
            models.CartItem.product_id == item.product_id,
        )
    ).scalar_one_or_none()

    if not existing:
        raise HTTPException(status_code=404, detail="Item not in cart")
    existing.quantity = item.quantity
    db.add(existing)
    db.commit()
    db.refresh(existing)
    return existing

@app.delete("/cart/{item_id}")
def delete_cart_item(item_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    item = db.get(models.CartItem, item_id)
    if not item or item.user_id != str(current_user.id):
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(item)
    db.commit()
    return {"message": "Item deleted successfully"}

@app.post("/checkout")
def checkout(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    user_id = str(current_user.id)
    cart_items = db.execute(select(models.CartItem).where(models.CartItem.user_id == user_id)).scalars().all()
    
    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")
    
    total = 0
    for item in cart_items:
        product = db.get(models.Product, item.product_id)
        if product.stock < item.quantity:
            raise HTTPException(status_code=400, detail=f"{product.name} stock not enough. Available: {product.stock}")
        product.stock -= item.quantity
        total += product.price * item.quantity
    
    new_order = models.Order(user_id=user_id, total_amount=total)
    db.add(new_order)
    db.commit()
    db.refresh(new_order)
    
    for item in cart_items:
        product = db.get(models.Product, item.product_id)
        order_item = models.OrderItem(
            order_id=new_order.id,
            product_id=item.product_id,
            quantity=item.quantity,
            price=product.price
        )
        db.add(order_item)
        db.delete(item)
    
    db.commit()
    return {"message": "Order placed successfully", "order_id": new_order.id, "total": total}

@app.get("/orders")
def get_orders(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    orders = db.execute(select(models.Order).where(models.Order.user_id == str(current_user.id))).scalars().all()
    return orders