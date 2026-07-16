using System.ComponentModel.DataAnnotations.Schema;
public class ShiftAssignment
{
    public long Id { get; set; }

    public long ShiftId { get; set; }

    public string Route { get; set; }

    public DateTime AssignmentDate { get; set; }

    public string Status { get; set; } = "Assigned";

    [NotMapped]
public string EmployeeNames { get; set; }

}