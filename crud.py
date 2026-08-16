from sqlalchemy.orm import Session
import models, schemas

def get_products(db: Session):
    return db.query(models.Product).all()

def add_to_cart(db: Session, item: schemas.CartItemCreate):
    db_item = models.CartItem(**item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

def get_cart(db: Session, user_id: str):
    return db.query(models.CartItem).filter(models.CartItem.user_id == user_id).all()