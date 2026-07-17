def test_register_user_success(client):
    """
    Test registering a user successfully.
    """
    payload = {
        "email": "testuser@example.com",
        "password": "securepassword123",
        "full_name": "Test User"
    }
    response = client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "testuser@example.com"
    assert data["full_name"] == "Test User"
    assert "id" in data
    assert "role" in data
    assert data["role"] == "customer"
    assert data["is_active"] is True
    # Ensure hashed_password is NOT returned in the API response
    assert "hashed_password" not in data
    assert "password" not in data


def test_register_user_duplicate_email(client):
    """
    Test registering a user with an email that is already registered.
    """
    payload = {
        "email": "duplicate@example.com",
        "password": "securepassword123",
        "full_name": "First Register"
    }
    # First registration
    response = client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 201

    # Second registration with same email
    response2 = client.post("/api/v1/auth/register", json=payload)
    assert response2.status_code == 400
    assert response2.json()["detail"] == "A user with this email address already exists."


def test_register_user_invalid_email(client):
    """
    Test registering with an invalid email address format.
    """
    payload = {
        "email": "invalidemailformat",
        "password": "securepassword123",
        "full_name": "Test User"
    }
    response = client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 422  # Pydantic validation error


def test_register_user_short_password(client):
    """
    Test registering with a password that is too short.
    """
    payload = {
        "email": "shortpwd@example.com",
        "password": "123",
        "full_name": "Test User"
    }
    response = client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 422  # Pydantic validation error
