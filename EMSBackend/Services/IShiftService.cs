using EMSBackend.DTOs;

namespace EMSBackend.Services.Interfaces
{
    public interface IShiftService
    {
        Task<long> CreateShiftAsync(CreateShiftDto dto);

        Task<List<ShiftResponseDto>> GetAllShiftsAsync();

        Task<ShiftResponseDto?> GetShiftByIdAsync(long id);
    }
}