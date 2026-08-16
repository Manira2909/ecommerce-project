from database import SessionLocal
import models

db = SessionLocal()

# DB empty ah irundha mattum add pannum
if db.query(models.Product).count() == 0:
    products = [
        models.Product(name="iPhone 15", description="Latest Apple Phone", category="Electronics", price=79999, stock=10, popularity=100),
        models.Product(name="Gaming Laptop", description="RTX 4060 Laptop", category="Electronics", price=120000, stock=5, popularity=80),
        models.Product(name="Headphones", description="Noise Cancelling", category="Accessories", price=4999, stock=20, popularity=60),
        models.Product(name="Smart Watch", description="Apple Watch", category="Electronics", price=35000, stock=15, popularity=70),
    ]
    db.add_all(products)
    db.commit()
    print("✅ Products added to DB!")
else:
    print("DB already has products")

db.close()