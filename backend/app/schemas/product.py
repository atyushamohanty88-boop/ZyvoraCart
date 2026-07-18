from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict


class ProductBase(BaseModel):
    name: str
    slug: str
    category: str
    price: float
    sale_price: Optional[float] = None
    stock: int
    rating: float = 0.0
    reviews_count: int = 0
    image_urls: List[str]
    description: str
    details: List[str]
    sizes: List[str]
    colors: List[str]
    reviews: List[dict] = []


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    sale_price: Optional[float] = None
    stock: Optional[int] = None
    rating: Optional[float] = None
    reviews_count: Optional[int] = None
    image_urls: Optional[List[str]] = None
    description: Optional[str] = None
    details: Optional[List[str]] = None
    sizes: Optional[List[str]] = None
    colors: Optional[List[str]] = None
    reviews: Optional[List[dict]] = None


class ProductResponse(ProductBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
