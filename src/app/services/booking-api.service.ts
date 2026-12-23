import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  AddressItem,
  CreateReservationRequest,
  CreateReviewRequest,
  Hotel,
  HotelFilterParams,
  ListResult,
  PagedResponse,
  Reservation,
  ReservationFilterParams,
  ReservedDateRange,
  Review,
  Room,
  RoomFilterParams,
  SaveItem,
  UpdateReservationRequest,
} from '../models/booking-api.models';

@Injectable({
  providedIn: 'root',
})
export class BookingApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://bookingapi.stepacademy.ge';

  private toParams(obj?: object): HttpParams {
    let params = new HttpParams();
    if (!obj) {
      return params;
    }
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }
    return params;
  }

  // Hotels
  getHotels(params?: HotelFilterParams): Observable<PagedResponse<Hotel>> {
    return this.http.get<PagedResponse<Hotel>>(`${this.baseUrl}/api/hotels`, {
      params: this.toParams(params),
    });
  }

  getHotelById(hotelId: number): Observable<Hotel> {
    return this.http.get<Hotel>(`${this.baseUrl}/api/hotels/${hotelId}`);
  }

  searchHotels(query: string): Observable<PagedResponse<Hotel> | Hotel[]> {
    return this.http.get<PagedResponse<Hotel> | Hotel[]>(`${this.baseUrl}/api/hotels/search`, {
      params: new HttpParams().set('Search', query),
    });
  }

  filterHotels(params: HotelFilterParams): Observable<PagedResponse<Hotel>> {
    return this.http.get<PagedResponse<Hotel>>(`${this.baseUrl}/api/hotels/filter`, {
      params: this.toParams(params),
    });
  }

  // Rooms
  getRoomsByHotel(hotelId: number, page = 1, take = 20): Observable<PagedResponse<Room>> {
    return this.http.get<PagedResponse<Room>>(`${this.baseUrl}/api/rooms/${hotelId}`, {
      params: new HttpParams().set('Page', page).set('Take', take),
    });
  }

  getRoomDetails(roomId: number): Observable<Room> {
    return this.http.get<Room>(`${this.baseUrl}/api/rooms/details/${roomId}`);
  }

  searchRooms(query: string): Observable<PagedResponse<Room> | Room[]> {
    return this.http.get<PagedResponse<Room> | Room[]>(`${this.baseUrl}/api/rooms/search`, {
      params: new HttpParams().set('Search', query),
    });
  }

  getReservedDates(roomId: number): Observable<ReservedDateRange[]> {
    return this.http.get<ReservedDateRange[]>(`${this.baseUrl}/api/rooms/reserved/${roomId}`);
  }

  filterRooms(params: RoomFilterParams): Observable<PagedResponse<Room>> {
    return this.http.get<PagedResponse<Room>>(`${this.baseUrl}/api/rooms/filter`, {
      params: this.toParams(params),
    });
  }

  // Reservations
  getReservations(params?: ReservationFilterParams): Observable<PagedResponse<Reservation>> {
    return this.http.get<PagedResponse<Reservation>>(`${this.baseUrl}/api/reservations`, {
      params: this.toParams(params),
    });
  }

  createReservation(payload: CreateReservationRequest): Observable<number> {
    return this.http.post<number>(`${this.baseUrl}/api/reservations`, payload);
  }

  getReservationById(reservationId: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.baseUrl}/api/reservations/${reservationId}`);
  }

  updateReservation(reservationId: number, payload: UpdateReservationRequest): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/reservations/${reservationId}`, payload);
  }

  deleteReservation(reservationId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/reservations/${reservationId}`);
  }

  filterReservations(params: ReservationFilterParams): Observable<PagedResponse<Reservation>> {
    return this.http.get<PagedResponse<Reservation>>(`${this.baseUrl}/api/reservations/filter`, {
      params: this.toParams(params),
    });
  }

  // Reviews
  getHotelReviews(hotelId: number): Observable<PagedResponse<Review>> {
    return this.http.get<PagedResponse<Review>>(`${this.baseUrl}/api/reviews/hotel/${hotelId}`);
  }

  getRoomReviews(roomId: number): Observable<PagedResponse<Review>> {
    return this.http.get<PagedResponse<Review>>(`${this.baseUrl}/api/reviews/room/${roomId}`);
  }

  addHotelReview(payload: CreateReviewRequest): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/reviews/hotel`, payload);
  }

  addRoomReview(payload: CreateReviewRequest): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/reviews/room`, payload);
  }

  updateReview(payload: Review): Observable<unknown> {
    return this.http.put(`${this.baseUrl}/api/reviews`, payload);
  }

  deleteReview(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/reviews/${productId}`);
  }

  // Saves
  getSavedHotels(): Observable<PagedResponse<SaveItem>> {
    return this.http.get<PagedResponse<SaveItem>>(`${this.baseUrl}/api/saves/hotels`);
  }

  getSavedRooms(): Observable<PagedResponse<SaveItem>> {
    return this.http.get<PagedResponse<SaveItem>>(`${this.baseUrl}/api/saves/rooms`);
  }

  saveHotel(hotelId: number): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/saves/hotel/${hotelId}`, {});
  }

  saveRoom(roomId: number): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/api/saves/room/${roomId}`, {});
  }

  deleteSave(saveId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/api/saves/${saveId}`);
  }

  // Addresses
  getAddresses(): Observable<ListResult<AddressItem>> {
    return this.http.get<ListResult<AddressItem>>(`${this.baseUrl}/api/addresses`);
  }
}
