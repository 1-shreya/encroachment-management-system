namespace EMSBackend.DTOs
{
    public class CreateShiftDto
    {
        public string ShiftNo { get; set; }

        public DateTime ShiftDate { get; set; }

        public TimeSpan ShiftStartTime { get; set; }

        public TimeSpan ShiftEndTime { get; set; }

        public long ZoneId { get; set; }

        public string? Remarks { get; set; }

        public List<long> OfficerIds { get; set; } = new();

        public List<long> VehicleIds { get; set; } = new();
    }
}