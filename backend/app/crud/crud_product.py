from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate


def get_product(db: Session, product_id: int) -> Optional[Product]:
    return db.query(Product).filter(Product.id == product_id).first()


def get_product_by_slug(db: Session, slug: str) -> Optional[Product]:
    return db.query(Product).filter(Product.slug == slug).first()


def get_products(db: Session, skip: int = 0, limit: int = 100) -> List[Product]:
    return db.query(Product).offset(skip).limit(limit).all()


def create_product(db: Session, *, obj_in: ProductCreate) -> Product:
    db_obj = Product(
        name=obj_in.name,
        slug=obj_in.slug,
        category=obj_in.category,
        price=obj_in.price,
        sale_price=obj_in.sale_price,
        stock=obj_in.stock,
        rating=obj_in.rating,
        reviews_count=obj_in.reviews_count,
        image_urls=obj_in.image_urls,
        description=obj_in.description,
        details=obj_in.details,
        sizes=obj_in.sizes,
        colors=obj_in.colors,
        reviews=obj_in.reviews,
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj


def update_product(db: Session, *, db_obj: Product, obj_in: ProductUpdate) -> Product:
    update_data = obj_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_obj, field, value)
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj


def delete_product(db: Session, product_id: int) -> Optional[Product]:
    db_obj = db.query(Product).filter(Product.id == product_id).first()
    if db_obj:
        db.delete(db_obj)
        db.commit()
    return db_obj
