public class ShiftMaster
{
    public long Id { get; set; }

    public string ShiftNo { get; set; }

    public DateTime ShiftDate { get; set; }

    public TimeSpan ShiftStartTime { get; set; }

    public TimeSpan ShiftEndTime { get; set; }

    public long ZoneId { get; set; }

    public string? Remarks { get; set; }

    public string Status { get; set; } = "Active";

    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

    public ICollection<ShiftOfficerMapping> ShiftOfficers { get; set; }

    public ICollection<ShiftVehicleMapping> ShiftVehicles { get; set; }
}