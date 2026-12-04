from sqlmodel import Field, SQLModel


class User(SQLModel, table=True):
    __tablename__ = "users"

    id: int | None = Field(default=None, primary_key=True)
    name: str = Field(min_length=1)
    email: str | None = Field(default=None, unique=True, index=True)
    google_sub: str | None = Field(default=None, unique=True, index=True)
