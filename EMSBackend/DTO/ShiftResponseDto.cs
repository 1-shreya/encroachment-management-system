namespace EMSBackend.DTOs
{
    public class ShiftResponseDto
    {
        public long Id { get; set; }

        public string ShiftNo { get; set; }

        public DateTime ShiftDate { get; set; }

        public TimeSpan ShiftStartTime { get; set; }

        public TimeSpan ShiftEndTime { get; set; }

        public long ZoneId { get; set; }

        public string? Remarks { get; set; }

        public string Status { get; set; }
    }
}