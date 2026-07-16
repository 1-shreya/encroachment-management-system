using System.ComponentModel.DataAnnotations.Schema;

public class ShiftVehicleMapping
{
    public long Id { get; set; }
    public long ShiftId { get; set; }
    public long VehicleId { get; set; }

    [ForeignKey("ShiftId")]
    public ShiftMaster ShiftMaster { get; set; }
}