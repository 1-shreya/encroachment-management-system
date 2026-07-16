using EMSBackend.Models;

namespace EMSBackend.Repositories.Interfaces
{
    public interface IShiftAssignmentEmployeeRepository
    {
        Task AddRangeAsync(
            List<ShiftAssignmentEmployee> employees);
    }
}