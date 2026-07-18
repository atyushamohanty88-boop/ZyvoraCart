# Import Base class from base_class
from app.db.base_class import Base  # noqa

# Import all models here so they register on Base.metadata before migrations
from app.models.user import User  # noqa
from app.models.product import Product  # noqa
