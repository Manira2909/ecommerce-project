from pydantic import BaseModel


class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    stock: int
    category: str = "General"
    popularity: int = 0

# Output ku - id varum
class Product(ProductCreate):
    id: int

    class Config:
        from_attributes = True

class CartItemCreate(BaseModel):
    user_id: str
    product_id: int
    quantity: int

class CartItem(BaseModel):
    id: int
    user_id: str
    product_id: int
    quantity: int
    
    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    email: str
    password: str

class User(BaseModel):
    id: int
    email: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

