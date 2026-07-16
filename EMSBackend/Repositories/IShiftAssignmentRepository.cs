public interface IShiftAssignmentRepository
{
    Task<ShiftAssignment> CreateAsync(
        ShiftAssignment assignment);

    Task<List<ShiftAssignment>> GetAllAsync();
}