using EMSBackend.Models;

namespace EMSBackend.Repositories.Interfaces
{
    public interface IShiftRepository
    {
        Task<ShiftMaster> CreateShiftAsync(ShiftMaster shift);

        Task AddOfficerMappingsAsync(List<ShiftOfficerMapping> officers);

        Task AddVehicleMappingsAsync(List<ShiftVehicleMapping> vehicles);

        Task<List<ShiftMaster>> GetAllShiftsAsync();

        Task<ShiftMaster?> GetShiftByIdAsync(long id);
    }
}