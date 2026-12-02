from decimal import Decimal

from app.models import Category, Product


def test_category_and_product_relationship(db):
    category = Category(name="Boissons", description="Boissons et jus")
    product = Product(
        name="Jus",
        description="Jus de fruits",
        price=Decimal("2.50"),
        stock=10,
        category=category,
    )
    db.add(product)
    db.commit()
    db.refresh(category)

    assert product.category_id == category.id
    assert product.category.name == "Boissons"
    assert category.products == [product]
