using System.ComponentModel.DataAnnotations.Schema;

public class ShiftOfficerMapping
{
    public long Id { get; set; }
    public long ShiftId { get; set; }
    public long OfficerId { get; set; }

    [ForeignKey("ShiftId")]
    public ShiftMaster ShiftMaster { get; set; }
}