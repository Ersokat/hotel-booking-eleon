# HotelBooking (Angular 22) — BookingAPI v2

ეს პროექტი აწყობილია მოწოდებული **BookingAPI** დოკუმენტაციის მიხედვით (`https://bookingapi.stepacademy.ge`).

## მნიშვნელოვანი კონფიგურაცია
- Base URL: `https://bookingapi.stepacademy.ge`
- `X-STEP-KEY`: ყველა მოთხოვნას ემატება HTTP Interceptor-ით (თუ ცარიელია, API მაინც მუშაობს, მაგრამ ჯავშნები და დაჯავშნილი თარიღები გასაღებზეა მიბმული).
- `Authorization: Bearer <token>`: ავტომატურად ემატება, როცა მომხმარებელი `POST /api/auth/login`-ით შედის.
- პაგინაცია: `HotelResponsePaged`, `RoomResponsePaged`, `ReservationResponsePaged`, `ReviewResponsePaged` (`items`, `currentPage`, `totalPages`, `totalCount`, `pageSize`, `hasMore`).
- შეფუთული პასუხი: `AddressResponseListResult` (`isSuccess`, `isFailure`, `error`, `value`).

## გაშვება
```bash
npm install
ng serve
```
