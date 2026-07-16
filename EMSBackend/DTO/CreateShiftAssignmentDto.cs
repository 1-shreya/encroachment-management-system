public class CreateShiftAssignmentDto
{
    public long ShiftId { get; set; }

    public string Route { get; set; }

    public List<long> OfficerIds { get; set; } = new();

    public List<long> VehicleIds { get; set; } = new();
}