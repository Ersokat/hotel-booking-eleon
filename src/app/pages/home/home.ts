import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { BookingApiService } from '../../services/booking-api.service';
import { AuthApiService } from '../../services/auth-api.service';
import {
  AddressItem,
  Hotel,
  Reservation,
  ReservedDateRange,
  Review,
  Room,
  RoomType,
} from '../../models/booking-api.models';

@Component({
  selector: 'app-home',
  imports: [FormsModule, DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly api = inject(BookingApiService);
  readonly auth = inject(AuthApiService);

  @Output() requestAuth = new EventEmitter<void>();

  hotels: Hotel[] = [];
  rooms: Room[] = [];
  reservations: Reservation[] = [];
  hotelReviews: Review[] = [];
  addresses: AddressItem[] = [];
  reservedDates: ReservedDateRange[] = [];

  selectedHotel: Hotel | null = null;
  selectedRoom: Room | null = null;

  // Hotel filter
  hotelSearch = '';
  hotelCity = '';
  minStarRating?: number;
  sortBy = '';
  sortDescending = false;

  // Room filter
  roomTypeFilter: number | '' = '';
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  onlyAvailable = false;

  // Reservation form
  checkInDate = '';
  checkOutDate = '';
  numberOfGuests = 2;
  specialRequests = '';
  editingReservationId: number | null = null;

  // Review form
  reviewRate = 5;
  reviewComment = '';

  statusMessage = '';
  isError = false;
  loading = false;

  readonly roomTypeOptions = [
    { value: RoomType.Standard, label: 'Standard / Single (0)' },
    { value: RoomType.Double, label: 'Double (1)' },
    { value: RoomType.Suite, label: 'Suite (2)' },
    { value: RoomType.Deluxe, label: 'Deluxe (3)' },
    { value: RoomType.Family, label: 'Family (4)' },
  ];

  ngOnInit(): void {
    this.loadHotels();
    this.loadReservations();
    this.loadAddresses();
  }

  loadHotels(): void {
    this.loading = true;
    this.api
      .filterHotels({
        Search: this.hotelSearch || undefined,
        City: this.hotelCity || undefined,
        MinStarRating: this.minStarRating,
        SortBy: this.sortBy || undefined,
        SortDescending: this.sortDescending || undefined,
        Page: 1,
        Take: 12,
      })
      .subscribe({
        next: (res) => {
          this.hotels = res?.items ?? [];
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  selectHotel(hotel: Hotel): void {
    this.selectedHotel = hotel;
    this.api.getHotelById(hotel.id).subscribe({
      next: (full) => (this.selectedHotel = full),
    });
    this.api.getRoomsByHotel(hotel.id, 1, 20).subscribe({
      next: (res) => (this.rooms = res?.items ?? []),
    });
    this.api.getHotelReviews(hotel.id).subscribe({
      next: (res) => (this.hotelReviews = res?.items ?? []),
    });
  }

  filterRooms(): void {
    this.api
      .filterRooms({
        HotelId: this.selectedHotel?.id,
        RoomType: this.roomTypeFilter === '' ? undefined : Number(this.roomTypeFilter),
        MinPrice: this.minPrice,
        MaxPrice: this.maxPrice,
        MinCapacity: this.minCapacity,
        IsAvailable: this.onlyAvailable || undefined,
        Page: 1,
        Take: 20,
      })
      .subscribe({
        next: (res) => (this.rooms = res?.items ?? []),
      });
  }

  openRoomBooking(room: Room): void {
    this.selectedRoom = room;
    this.editingReservationId = null;
    this.statusMessage = '';
    this.isError = false;
    this.api.getReservedDates(room.id).subscribe({
      next: (ranges) => (this.reservedDates = ranges ?? []),
      error: () => (this.reservedDates = []),
    });
  }

  submitReservation(): void {
    if (!this.selectedRoom) {
      return;
    }
    this.statusMessage = '';
    this.isError = false;

    const payload = {
      roomId: this.selectedRoom.id,
      checkInDate: new Date(this.checkInDate).toISOString(),
      checkOutDate: new Date(this.checkOutDate).toISOString(),
      numberOfGuests: Number(this.numberOfGuests),
      specialRequests: this.specialRequests.trim() || undefined,
    };

    const req$ = this.editingReservationId
      ? this.api.updateReservation(this.editingReservationId, payload)
      : this.api.createReservation(payload);

    req$.subscribe({
      next: (createdId) => {
        this.statusMessage = this.editingReservationId
          ? `ჯავშანი #${this.editingReservationId} განახლდა.`
          : `ჯავშანი შეიქმნა (ID: ${createdId}).`;
        this.editingReservationId = null;
        this.loadReservations();
        this.api.getReservedDates(this.selectedRoom!.id).subscribe({
          next: (ranges) => (this.reservedDates = ranges ?? []),
        });
      },
      error: (err) => {
        this.isError = true;
        this.statusMessage =
          err?.status === 401
            ? '401 Unauthorized: შედით სისტემაში ან შეამოწმეთ X-STEP-KEY.'
            : (err?.error?.message ?? 'ჯავშნის შეცდომა.');
      },
    });
  }

  editReservation(item: Reservation): void {
    this.editingReservationId = item.id;
    this.selectedRoom = {
      id: item.roomId,
      hotelId: item.hotelId ?? 0,
      name: `Room #${item.roomId}`,
      roomType: 0,
      pricePerNight: 0,
    };
    this.checkInDate = item.checkInDate.slice(0, 10);
    this.checkOutDate = item.checkOutDate.slice(0, 10);
    this.numberOfGuests = item.numberOfGuests;
    this.specialRequests = item.specialRequests ?? '';
  }

  cancelReservation(id: number): void {
    this.api.deleteReservation(id).subscribe({
      next: () => this.loadReservations(),
    });
  }

  loadReservations(): void {
    this.api.getReservations({ Page: 1, Take: 20 }).subscribe({
      next: (res) => (this.reservations = res?.items ?? []),
      error: () => (this.reservations = []),
    });
  }

  saveSelectedHotel(): void {
    if (!this.selectedHotel) {
      return;
    }
    this.api.saveHotel(this.selectedHotel.id).subscribe({
      next: () => {
        this.statusMessage = 'სასტუმრო დაემატა შენახულებში.';
        this.isError = false;
      },
    });
  }

  saveSelectedRoom(): void {
    if (!this.selectedRoom) {
      return;
    }
    this.api.saveRoom(this.selectedRoom.id).subscribe({
      next: () => {
        this.statusMessage = 'ოთახი დაემატა შენახულებში.';
        this.isError = false;
      },
    });
  }

  submitHotelReview(): void {
    if (!this.selectedHotel) {
      return;
    }
    this.api
      .addHotelReview({
        hotelId: this.selectedHotel.id,
        rate: Number(this.reviewRate),
        comment: this.reviewComment.trim() || undefined,
      })
      .subscribe({
        next: () => {
          this.reviewComment = '';
          this.api.getHotelReviews(this.selectedHotel!.id).subscribe({
            next: (res) => (this.hotelReviews = res?.items ?? []),
          });
        },
      });
  }

  loadAddresses(): void {
    this.api.getAddresses().subscribe({
      next: (res) => {
        this.addresses = res?.isSuccess ? (res.value ?? []) : [];
      },
      error: () => (this.addresses = []),
    });
  }
}
