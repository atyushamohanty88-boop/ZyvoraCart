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


def test_login_user_success(client):
    """
    Test logging in a user successfully.
    """
    # Register the user first
    payload = {
        "email": "loginuser@example.com",
        "password": "securepassword123",
        "full_name": "Login User"
    }
    client.post("/api/v1/auth/register", json=payload)

    # Attempt to login
    login_payload = {
        "email": "loginuser@example.com",
        "password": "securepassword123"
    }
    response = client.post("/api/v1/auth/login", json=login_payload)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == "loginuser@example.com"


def test_login_user_invalid_credentials(client):
    """
    Test logging in with an invalid email or password.
    """
    # Register a user
    payload = {
        "email": "wrongpwd@example.com",
        "password": "correctpassword123",
        "full_name": "Wrong Password User"
    }
    client.post("/api/v1/auth/register", json=payload)

    # Attempt to login with bad password
    login_payload = {
        "email": "wrongpwd@example.com",
        "password": "wrongpassword123"
    }
    response = client.post("/api/v1/auth/login", json=login_payload)
    assert response.status_code == 401
    assert response.json()["detail"] == "Incorrect email or password."


def test_refresh_token_success(client):
    """
    Test exchanging a valid refresh token for a new access token.
    """
    # Register and login
    payload = {
        "email": "refresh@example.com",
        "password": "securepassword123",
        "full_name": "Refresh User"
    }
    client.post("/api/v1/auth/register", json=payload)
    login_res = client.post("/api/v1/auth/login", json={
        "email": "refresh@example.com",
        "password": "securepassword123"
    })
    tokens = login_res.json()
    refresh_token = tokens["refresh_token"]

    # Request a new access token
    response = client.post("/api/v1/auth/refresh", json={"refresh_token": refresh_token})
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["refresh_token"] == refresh_token
    assert data["token_type"] == "bearer"

