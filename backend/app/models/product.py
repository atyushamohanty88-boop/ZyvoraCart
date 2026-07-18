from datetime import datetime
from sqlalchemy import Integer, String, Float, JSON, DateTime, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base_class import Base


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), index=True, nullable=False)
    slug: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    category: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    price: Mapped[float] = mapped_column(Float, nullable=False)
    sale_price: Mapped[float] = mapped_column(Float, nullable=True)
    stock: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    rating: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    reviews_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    image_urls: Mapped[list] = mapped_column(JSON, nullable=False)  # List of URLs
    description: Mapped[str] = mapped_column(String(1000), nullable=False)
    details: Mapped[list] = mapped_column(JSON, nullable=False)  # List of product specifications
    sizes: Mapped[list] = mapped_column(JSON, nullable=False)  # List of available sizes
    colors: Mapped[list] = mapped_column(JSON, nullable=False)  # List of available colors
    reviews: Mapped[list] = mapped_column(JSON, nullable=False, default=list)  # List of review dicts

    created_at: Mapped[datetime] = mapped_column(
        DateTime, 
        server_default=func.now(), 
        nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, 
        server_default=func.now(), 
        onupdate=func.now(), 
        nullable=False
    )
