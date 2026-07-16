public interface IShiftAssignmentService
{
    Task<long> CreateAsync(
        CreateShiftAssignmentDto dto);

    Task<List<ShiftAssignment>>
        GetAllAsync();
}