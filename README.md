# API ENDPOINTS 

## Authentication

**Endpoint**: `/api/auth`

**Description**: Utilises Better Auth to handle authentication, session handling, signup

## Recipe

**Endpoint**: `/api/recipe`

**Method**: POST

**Authentication Required**: Yes

**Description**: Creates and adds recipe to database, adds steps to database, checks for session information

**Status**: Unfinished currently, need to add all fields as well as ratelimit
| Parameter | Type | Required | Description |
|---|---|---|---|
| rcpName | string | Yes | Name of recipe |
| rcpDesc | string | No | Description of recipe |
| vegetarian | boolean | No | Optional if recipe is vegetarian |
| vegan | boolean | No | Optional if recipe is vegan |
| halal | boolean | No | Optional if recipe is halal |
| glutenFree | boolean | No | Optional if recipe is gluten free |
| dairyFree | boolean | No | Optional if recipe is dairy free |
| prepTime | number | No (default: 0) | Specify prep time |
| cookTime | number | No (default: 0) | Specify cooking time |
| servings | number | No (default: 1, min: 1) | Specify serving count |
| allergens | string | No (default: No allergens) | Specify any allergen warnings |
| likes | number | No (default: 0, min: 0) | Like counter on recipe |
| ingredients | string | Yes | Each ingredient in recipe |
| private | boolean | No (default: false) | Privacy boolean |

**METHOD**: PATCH

**Authentication Required**: Yes

**Description**: Updates recipe from rcpId. Request only requires fields that are being updated.

**Endpoint**: `/api/recipe?rcpId=?`

**Method**: GET, DELETE

**Authentication Required**: No(GET), Yes(DELETE)

**Description**: Get all recipe information from rcpId | Delete recipe


## Search

**Endpoint**: `api/recipe/search?query=`

**Method**: GET

**Authentication Required**: No

**Description**: Finds all recipes in database matching query

**Status**: Needs update to allow filter in search query

## Favourite

**Endpoint**: `api/recipe/favourite`

**METHOD**: POST, GET

**Authentication Required**: Yes

| Method | Description |
|---|---|
| POST | Request contains rcpId, adds to favourites database the userId and rcpId |
| GET | Finds all entries in favourites collection with corresponding userId and populates JSON with each recipe |

## Comment

**Endpoint**: `api/recipe/comment`

**Method**: POST

**Authentication Required**: Yes

**Description**: Send a comment on a specific recipe, limited to 3 per minute

| Parameter | Type | Required | Description |
|---|---|---|---|
| rcpId | ObjectID | Yes | rcpId from the database |
| comment | string | Yes | Comment sent by user (Max: 1000 chars) |

**Endpoint**: `api/recipe/comment?recipe=`

**Method**: GET

**Authentication Required**: No

**Description** Get all comments on specific recipe
 
**Endpoint**: `api/recipe/comment/[id]`

**Method**: DELETE, PATCH

**Authentication Required**: Yes

| Method | Description |
|---|---|
| DELETE | Deletes comment with corresponding ObjectID |
| PATCH | Updates comment with corresponding ObjectID, requires comment field |
