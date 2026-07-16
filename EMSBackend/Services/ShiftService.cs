using EMSBackend.DTOs;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class ShiftService : IShiftService
    {
        private readonly IShiftRepository _shiftRepository;

        public ShiftService(IShiftRepository shiftRepository)
        {
            _shiftRepository = shiftRepository;
        }

        public async Task<long> CreateShiftAsync(CreateShiftDto dto)
        {
            var shift = new ShiftMaster
            {
                ShiftNo = dto.ShiftNo,
             //  ShiftDate = dto.ShiftDate,
             ShiftDate = DateTime.SpecifyKind(dto.ShiftDate, DateTimeKind.Utc),
                ShiftStartTime = dto.ShiftStartTime,
                ShiftEndTime = dto.ShiftEndTime,
                ZoneId = dto.ZoneId,
                Remarks = dto.Remarks,
                Status = "Active",
                CreatedDate = DateTime.UtcNow
            };

            var createdShift = await _shiftRepository.CreateShiftAsync(shift);

            var officers = dto.OfficerIds.Select(x => new ShiftOfficerMapping
            {
                ShiftId = createdShift.Id,
                OfficerId = x
            }).ToList();

            await _shiftRepository.AddOfficerMappingsAsync(officers);

            var vehicles = dto.VehicleIds.Select(x => new ShiftVehicleMapping
            {
                ShiftId = createdShift.Id,
                VehicleId = x
            }).ToList();

            await _shiftRepository.AddVehicleMappingsAsync(vehicles);

            return createdShift.Id;
        }

        public async Task<List<ShiftResponseDto>> GetAllShiftsAsync()
        {
            var shifts = await _shiftRepository.GetAllShiftsAsync();

            return shifts.Select(x => new ShiftResponseDto
            {
                Id = x.Id,
                ShiftNo = x.ShiftNo,
                ShiftDate = x.ShiftDate,
                ShiftStartTime = x.ShiftStartTime,
                ShiftEndTime = x.ShiftEndTime,
                ZoneId = x.ZoneId,
                Remarks = x.Remarks,
                Status = x.Status
            }).ToList();
        }

        public async Task<ShiftResponseDto?> GetShiftByIdAsync(long id)
        {
            var shift = await _shiftRepository.GetShiftByIdAsync(id);

            if (shift == null)
                return null;

            return new ShiftResponseDto
            {
                Id = shift.Id,
                ShiftNo = shift.ShiftNo,
                ShiftDate = shift.ShiftDate,
                ShiftStartTime = shift.ShiftStartTime,
                ShiftEndTime = shift.ShiftEndTime,
                ZoneId = shift.ZoneId,
                Remarks = shift.Remarks,
                Status = shift.Status
            };
        }
    }
}