# library-management-system
This is a lms for understanding mern at beginner level
## users
GET : get all the list of existing users in the system
POST : create/register a new user

## users/{id}
GET :  Detail of single user by id
PUT : Update single user detail by id
DEL : Delete the user by id(after checking user still have issued book) && (is there any penalty to be collected)

## users/subscription-details/{id}
GET : Get a user subscription details by their ID>>Date of subscription >> valid till >> fine any

## books/
GET : Get all the books in the system
POST : Add a new book to the system

## books/{id}
GET : Get all the books in the system by id
PUT :  update the book in the system by its id
DELETE : Delete a book by its id

## books/issued

GET : Get all the issued books

## books/issued/withFine

GET : Get all the books with fine amount

### Subscription types
basic(3 mnth)
standard(6 mnth)
premium(12 mnth)

 If user miss the renewal date then , user will give 100$
 If user misses his subscription, then user is expected to pay $100
 If user misses both renewal and subscription then collected amount should be 200 dollar

Now Commands:
npm  init
npm i express
npm I nodemon –save-dev
npm run dev(for running the application)

When pushing to github we don’t push mode module and package lockjson. We write the in gitignore.

