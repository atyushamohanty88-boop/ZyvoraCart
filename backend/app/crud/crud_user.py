from sqlalchemy.orm import Session

from app.core.security import get_password_hash
from app.models.user import User
from app.schemas.user import UserCreate


def get_user_by_email(db: Session, email: str) -> User | None:
    """
    Retrieve a user from the database by email address.
    """
    return db.query(User).filter(User.email == email.lower().strip()).first()


def create_user(db: Session, obj_in: UserCreate) -> User:
    """
    Create a new user, hashing the password before saving to the database.
    """
    hashed_password = get_password_hash(obj_in.password)
    db_user = User(
        email=obj_in.email,
        hashed_password=hashed_password,
        full_name=obj_in.full_name,
        role="customer",  # default role for registered customers
        is_active=True,
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
