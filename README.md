# Projekt i kursen DT210G, Fördjupad frontend-utveckling

## Webbtjänst
Webbtjänsten är ett REST-baserat API byggt med NestJS och PostgreSQL. Syftet är att hämta filmer från The Movie Database(TMDB), hantera användare, recensioner, gillamarkeringar och autentisering. Tjänsten använder JWT-baserad autentisering där registrerade användare kan gilla filmer, skriva resensioner och gilla recensioner. API:er kombinerar extern filmdata från TMDB med intern användargenrerad data.

## Installerade paket
Här är de viktigaste installerade paketen som används i projektet:
### Backend
- @nestjs/common
- @nestjs/core
- @nestjs/typeorm
- @nestjs/jwt
- @nestjs/passport
### Databas
- typeorm
- pg
### Autentisering & validering
- passport
- passport-jwt
- bcrypt
- class-validator
- class-transformer

## Databas entiteter
API:et erbjuder CRUD-funktionalitet för användare(users), recensioner(reviews), likes på recensioner (review-likes) och likes på filmer (movie-likes)
### User
| Fält | Datatyp | Beskrivning |
|------|---------|-------------|
| id | INT | Unikt id|
| firstname | STRING | Förnamn |
| lastname | STRING | Efternamn |
| email | STRING | E-post |
| password | STRING | Hashat Lösenord |
| role | STRING | Roll(admin, user) |
| created_at | DATETIME | Datum för användarens skapande |
| updated_at | DATETIME | Datum för användarens senaste uppdatering |

### MovieLike
| Fält | Datatyp | Beskrivning |
|------|---------|-------------|
| id | INT | Unikt id |
| movieId | INT | TMDB-ID för filmen|
| user | User | Inloggad användaren som har gillat filmen |
| created_at | DATETIME | Datum för likes skapande |

### Review
| Fält | Datatyp | Beskrivning |
|------|---------|-------------|
| id | INT | Unikt id |
| movieId | INT | TMDB-ID för filmen|
| text | STRING | Recensionstext |
| rating | INT | Betyg(1-5)|
| user | User | Inloggad användaren som har gillat filmen |
| created_at | DATETIME | Datum för recensions skapande |
### ReviewLike
| Fält | Datatyp | Beskrivning |
|------|---------|-------------|
| id | INT | Unikt id |
| review | Review | Recensionen som gillas|
| user | User | Inloggad användaren som har gillat recension |
| created_at | DATETIME | Datum för recensionslike skapande |

## Användning
Nedan finns URLs ändpunkter för att använda CRUD-operationer:
| Metod | Ändpunkt | Beskrivning |
|-------|----------|-------------|
| GET | /users | Hämta alla användarna |
| GET | /users/:id | Hämta användare med specifikt id |
| POST | /users | Lägg till en ny användare |
| PATCH | /users/:id | Uppdatera användare med specifikt id |
| DELETE | /users/:id | Radera användare med specifikt id |
| POST | /admin/create-admin | Lägg till en ny admin |
| POST | /auth/register | Lägg till ett nytt användarkonto |
| POST | /auth/login | Logga in till användarkonto |
| GET | /auth/profile | Hämta användarprofil med skyddade uppgifter |
| GET | /movies/:movieId | Hämta filmdata från TMDB + movielike|
| GET | /movies?q= | Sök filmer via TMDB |
| POST | /movies/:movieId/like | Gilla en film |
| DELETE | /movies/:movieId/like | Ta bort gillamarkering från en film |
| GET | /reviews/:movieId| Hämta alla recensioner för en film |
| POST | /reviews/ | Skapa en recension |
| PATCH | /reviews/:id | Uppdatera en recension med specifik Id |
| DELETE | /reviews/:id | Radera en recension med specifik Id |
| Post | /reviews/:id/like| Gilla en recension |
| DELETE | /reviews/:id/like| Ta bor gillamarkering från en recension |

### Tommy Issa, tois2401