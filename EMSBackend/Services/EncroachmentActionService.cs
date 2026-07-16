using EMSBackend.DTO;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class EncroachmentActionService : IEncroachmentActionService
    {
        private readonly IEncroachmentActionRepository _repository;

        public EncroachmentActionService(
            IEncroachmentActionRepository repository)
        {
            _repository = repository;
        }

        public async Task<long> CreateAsync(
            CreateEncroachmentActionDto dto)
        {
            var action = new EncroachmentAction
            {
                EncroachmentId = dto.EncroachmentId,
                ShiftId = dto.ShiftId,
                ActionDate = DateTime.SpecifyKind(
                    dto.ActionDate,
                    DateTimeKind.Utc),
                ActionTaken = dto.ActionTaken,
                Remarks = dto.Remarks,
                Status = dto.Status
            };

            var result = await _repository.CreateAsync(action);

            return result.Id;
        }

        public async Task<List<EncroachmentAction>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<EncroachmentAction?> GetByIdAsync(long id)
        {
            return await _repository.GetByIdAsync(id);
        }
    }
}