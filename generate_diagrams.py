import os
import urllib.request

output_dir = os.path.join(os.getcwd(), "diagrams")
os.makedirs(output_dir, exist_ok=True)

# 1. USE CASE DIAGRAM
use_case_plantuml = """@startuml
skinparam dpi 200
skinparam actorStyle awesome
skinparam packageStyle rectangle
skinparam roundCorner 8
skinparam defaultFontName "Segoe UI", Arial, sans-serif
skinparam defaultFontSize 12

skinparam rectangle {
    BackgroundColor #F8FAFC
    BorderColor #334155
    BorderThickness 1.5
    FontSize 14
    FontStyle bold
}

skinparam package {
    BackgroundColor #FFFFFF
    BorderColor #94A3B8
    BorderThickness 1.2
    FontSize 13
    FontStyle bold
}

skinparam usecase {
    BackgroundColor #EFF6FF
    BorderColor #2563EB
    BorderThickness 1.5
    ArrowColor #1E293B
    ArrowThickness 1.2
}

skinparam actor {
    BackgroundColor #FEF3C7
    BorderColor #D97706
    FontSize 12
    FontStyle bold
}

left to right direction

actor "System Administrator\\n/ Fleet Manager" as Admin #DBEAFE
actor "Bus Driver" as Driver #FEF3C7
actor "Passenger / Commuter" as Passenger #DCFCE7

actor "Payment Gateway\\n(Stripe / IPG)" as PaymentGW #FEE2E2
actor "GPS Fleet Tracker" as GPSService #F3E8FF

rectangle "Rapid Route - Enterprise Transit Management System" {
    
    package "Fleet & Personnel Management" {
        usecase "Manage Drivers & Documents" as UC_Drivers
        usecase "Manage Vehicles & Fleets" as UC_Vehicles
        usecase "Log & Schedule Maintenance" as UC_Maintenance
        usecase "Assign Driver to Bus" as UC_AssignDriver
    }

    package "Route & Transit Operations" {
        usecase "Manage Routes & Geographic Halts" as UC_Routes
        usecase "Create & Publish Bus Schedules" as UC_Schedules
        usecase "Real-time Fleet Tracking" as UC_LiveTrack
        usecase "View Assigned Duty & Trips" as UC_DriverDuty
    }

    package "Booking & Ticketing Services" {
        usecase "Search Bus Schedules & Seats" as UC_Search
        usecase "Select Seat & Reserve Ticket" as UC_BookTicket
        usecase "Process Online / POS Payment" as UC_Payment
        usecase "Cancel Ticket & Process Refund" as UC_CancelBooking
        usecase "Generate Digital E-Ticket & QR" as UC_IssueTicket
    }

    package "Finance & System Administration" {
        usecase "View Revenue & Financial Analytics" as UC_Finance
        usecase "Manage Users & Role Permissions" as UC_UserRoles
        usecase "Audit Logs & System Monitoring" as UC_AuditLogs
    }

    ' Admin associations
    Admin --> UC_Drivers
    Admin --> UC_Vehicles
    Admin --> UC_Maintenance
    Admin --> UC_AssignDriver
    Admin --> UC_Routes
    Admin --> UC_Schedules
    Admin --> UC_LiveTrack
    Admin --> UC_Finance
    Admin --> UC_UserRoles
    Admin --> UC_AuditLogs

    ' Driver associations
    Driver --> UC_DriverDuty
    Driver --> UC_LiveTrack

    ' Passenger associations
    Passenger --> UC_Search
    Passenger --> UC_BookTicket
    Passenger --> UC_CancelBooking

    ' Includes & Extends
    UC_BookTicket .> UC_Payment : <<include>>
    UC_BookTicket .> UC_IssueTicket : <<include>>
    UC_CancelBooking .> UC_Payment : <<extend>> : Refund

    ' External System associations
    UC_Payment --> PaymentGW
    UC_LiveTrack --> GPSService
}
@enduml
"""

# 2. SEQUENCE DIAGRAM
sequence_plantuml = """@startuml
skinparam dpi 200
autonumber
skinparam roundCorner 8
skinparam defaultFontName "Segoe UI", Arial, sans-serif
skinparam defaultFontSize 12

skinparam sequence {
    ArrowColor #2563EB
    ArrowThickness 1.5
    ActorBorderColor #2563EB
    ActorBackgroundColor #EFF6FF
    LifeLineBorderColor #3B82F6
    LifeLineBackgroundColor #DBEAFE
    
    ParticipantBorderColor #334155
    ParticipantBackgroundColor #F1F5F9
    ParticipantFontSize 13
    ParticipantFontStyle bold
    
    GroupBorderColor #475569
    GroupBackgroundColor #F8FAFC
    GroupHeaderFontSize 12
    GroupFontSize 11
}

actor "Passenger" as User #DBEAFE
participant "Rapid Route\\nWeb App / Admin Panel" as UI #EFF6FF
participant "API Gateway &\\nBooking Service" as API #E0E7FF
participant "Schedule & Inventory\\nEngine" as ScheduleSvc #FEF3C7
participant "Payment Gateway\\n(Stripe / IPG)" as PayGW #FEE2E2
database "PostgreSQL &\\nPostGIS DB" as DB #DCFCE7
participant "Notification\\nService" as Notify #F3E8FF

== Phase 1: Search Trip & Seat Availability ==

User -> UI: 1. Select Origin, Destination & Travel Date
activate UI
UI -> API: GET /api/v1/biz/schedules/search?origin=X&dest=Y&date=Z
activate API
API -> DB: Query matching routes, schedules & bus capacity
activate DB
DB --> API: Return schedules, bus details & available seats
deactivate DB
API --> UI: 200 OK (Trip lists & interactive seat matrix)
deactivate API
UI --> User: Display bus options & seat layout
deactivate UI

== Phase 2: Seat Selection & Temporary Lock ==

User -> UI: 2. Pick Seats (e.g. A3, A4) & Fill Passenger Info
activate UI
UI -> API: POST /api/v1/biz/bookings (tripId, seatNumbers, passengerInfo)
activate API
API -> ScheduleSvc: Check seat collision & request 10-min reservation lock
activate ScheduleSvc
ScheduleSvc -> DB: INSERT INTO biz.bookings (status = 'PENDING')
activate DB
DB --> ScheduleSvc: Seat lock registered successfully
deactivate DB
ScheduleSvc --> API: Lock granted with Total Fare calculated
deactivate ScheduleSvc
API --> UI: 201 Created (Booking ID, Payment Session)
deactivate API
UI --> User: Show Secure Payment Checkout Screen
deactivate UI

== Phase 3: Payment Processing & Ticket Confirmation ==

User -> UI: 3. Submit Payment Credentials (Card / Wallet)
activate UI
UI -> PayGW: Authorize & Charge Payment
activate PayGW
PayGW -> PayGW: Verify with Bank Gateway

alt Payment Approved
    PayGW --> UI: Payment Success (Txn ID: TXN-89320)
    UI -> API: POST /api/v1/fin/payments/confirm (TxnRef, BookingId)
    activate API
    
    API -> DB: BEGIN TRANSACTION
    activate DB
    API -> DB: UPDATE biz.bookings SET status = 'CONFIRMED'
    API -> DB: INSERT INTO fin.payments (amount, status = 'SUCCESS', txn_id)
    API -> DB: COMMIT TRANSACTION
    DB --> API: Transaction finalized
    deactivate DB
    
    API -> Notify: Trigger E-Ticket Dispatch
    activate Notify
    Notify -> User: Send E-Ticket with QR Code via SMS & Email
    deactivate Notify
    
    API --> UI: 200 OK (Booking Confirmed + E-Ticket Data)
    deactivate API
    UI --> User: Show Confirmation screen & Download Ticket PDF
else Payment Declined / Timeout
    PayGW --> UI: Payment Failure (Insufficient Funds / Timeout)
    deactivate PayGW
    UI -> API: POST /api/v1/biz/bookings/cancel (BookingId)
    activate API
    API -> DB: UPDATE biz.bookings SET status = 'CANCELLED' (Release Seat Lock)
    activate DB
    DB --> API: Seats released
    deactivate DB
    API --> UI: 400 Bad Request (Payment Failed)
    deactivate API
    UI --> User: Display Payment Error & allow retry
    deactivate UI
end
@enduml
"""

# 3. CLASS DIAGRAM
class_plantuml = """@startuml
skinparam dpi 200
skinparam roundCorner 8
skinparam defaultFontName "Segoe UI", Arial, sans-serif
skinparam classFontSize 12
skinparam classAttributeFontSize 11

skinparam class {
    BackgroundColor #F8FAFC
    BorderColor #334155
    BorderThickness 1.5
    HeaderBackgroundColor #E2E8F0
}

package "Core Domain (Fleet & Personnel)" #F1F5F9 {
    
    abstract class UserAccount {
        + UUID id
        + String email
        + String phone
        + String passwordHash
        + String userType
        + Boolean isActive
        + DateTime lastLoginAt
        + login(): Boolean
        + updateProfile(): void
    }

    class Driver {
        + UUID id
        + String nicNumber
        + String fullName
        + String licenseNumber
        + Date licenseExpiry
        + String licenseClass
        + String phone
        + String emergencyContact
        + Boolean isActive
        + getActiveAssignment(): DriverAssignment
        + updateDutyStatus(status): void
    }

    class DriverDocument {
        + UUID id
        + String docType
        + String filePath
        + Date issuedAt
        + Date expiresAt
        + Boolean isVerified
        + verifyDocument(): Boolean
    }

    class Vehicle {
        + UUID id
        + String regNumber
        + String chassisNumber
        + String make
        + String model
        + Int totalSeats
        + String fuelType
        + Boolean hasAc
        + Decimal odometerKm
        + Boolean isActive
        + getMaintenanceHistory(): List<VehicleMaintenance>
        + checkAvailability(): Boolean
    }

    class VehicleMaintenance {
        + UUID id
        + String maintenanceType
        + String description
        + Decimal cost
        + Date serviceDate
        + Date nextServiceDate
        + String performedBy
    }

    class DriverAssignment {
        + UUID id
        + Date assignedFrom
        + Date assignedTo
        + Boolean isCurrent
        + String assignedBy
    }
}

package "Route & Network Domain" #EFF6FF {

    class Halt {
        + UUID id
        + String name
        + String address
        + Double latitude
        + Double longitude
        + Boolean isActive
        + getNearbyHalts(radiusKm): List<Halt>
    }

    class Route {
        + UUID id
        + String routeNumber
        + String name
        + Decimal totalDistanceKm
        + Int estimatedDurationMins
        + Boolean isActive
        + getRouteStops(): List<RouteHalt>
    }

    class RouteHalt {
        + UUID id
        + Int sequenceOrder
        + Decimal distanceFromOriginKm
        + Int travelTimeFromOriginMins
    }
}

package "Business & Transactional Domain" #F0FDF4 {

    class Schedule {
        + UUID id
        + Time departureTime
        + Time arrivalTime
        + List<Int> daysOfWeek
        + Date validFrom
        + Date validTo
        + Boolean isActive
        + getAvailableSeats(date): List<Seat>
    }

    class Passenger {
        + UUID id
        + String fullName
        + String phone
        + String email
        + String nicNumber
        + String loyaltyTier
        + Int totalTrips
        + getBookingHistory(): List<Booking>
    }

    class Booking {
        + UUID id
        + String bookingRef
        + Date travelDate
        + List<String> seatNumbers
        + Decimal totalFare
        + String status
        + DateTime createdAt
        + confirmBooking(): void
        + cancelBooking(): void
    }

    class Payment {
        + UUID id
        + String transactionId
        + Decimal amount
        + String paymentMethod
        + String paymentStatus
        + DateTime paidAt
        + processPayment(): Boolean
        + refundPayment(): Boolean
    }
}

' Relationships & Multiplicities
UserAccount <|-- Driver
UserAccount <|-- Passenger

Driver "1" *-- "0..*" DriverDocument : has >
Vehicle "1" *-- "0..*" VehicleMaintenance : logs >

Driver "1" -- "0..*" DriverAssignment : assigned to
Vehicle "1" -- "0..*" DriverAssignment : assigned with

Route "1" *-- "2..*" RouteHalt : contains >
Halt "1" -- "0..*" RouteHalt : located at >
Route "1" --> "1" Halt : origin
Route "1" --> "1" Halt : destination

Schedule "0..*" --> "1" Route : operates on >
Schedule "0..*" --> "1" Vehicle : uses >
Schedule "0..*" --> "1" Driver : driven by >

Schedule "1" -- "0..*" Booking : booked for >
Passenger "1" -- "0..*" Booking : places >
Booking "1" -- "1" Payment : settled by >

@enduml
"""

diagrams = {
    "use_case_diagram.png": use_case_plantuml,
    "sequence_diagram.png": sequence_plantuml,
    "class_diagram.png": class_plantuml,
}

for filename, puml_source in diagrams.items():
    filepath = os.path.join(output_dir, filename)
    print(f"Generating {filename}...")
    try:
        req = urllib.request.Request(
            "https://kroki.io/plantuml/png",
            data=puml_source.encode("utf-8"),
            headers={"Content-Type": "text/plain; charset=utf-8", "User-Agent": "Mozilla/5.0"}
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
            with open(filepath, "wb") as f:
                f.write(data)
            print(f"[OK] Successfully saved {filename} ({len(data)} bytes) to {filepath}")
    except Exception as e:
        print(f"[ERROR] Failed to generate {filename}: {e}")
