import os
import jwt

from dotenv import load_dotenv
from jwt import PyJWKClient
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

load_dotenv()

CLERK_ISSUER = os.environ["CLERK_ISSUER"]
CLERK_AUTHORIZED_PARTY = os.environ["CLERK_AUTHORIZED_PARTY"]

jwks_client = PyJWKClient(
    f"{CLERK_ISSUER}/.well-known/jwks.json"
)

security = HTTPBearer(auto_error=False)


def get_current_user_id(
    credentials: HTTPAuthorizationCredentials | None = Depends(security)
) -> str:
    if credentials is None:
        raise HTTPException(status_code=401, detail="Missing token")

    token = credentials.credentials

    try:
        signing_key = jwks_client.get_signing_key_from_jwt(token)

        payload = jwt.decode(
            token,
            signing_key.key,
            algorithms=["RS256"],
            issuer=CLERK_ISSUER,
            options={
                "require": ["exp", "iat", "sub", "iss", "nbf"],
                "verify_aud": False
            }
        )

        if payload.get("azp") != CLERK_AUTHORIZED_PARTY:
            raise HTTPException(
                status_code=401,
                detail="Invalid authorized party"
            )

        return payload["sub"]

    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")