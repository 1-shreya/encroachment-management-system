using EMSBackend.DTO;
using EMSBackend.Models;
using EMSBackend.Repositories;
using EMSBackend.Services.Interfaces;

namespace EMSBackend.Services
{
    public class ApprovalService : IApprovalService
    {
        private readonly IApprovalRepository _repository;

        public ApprovalService(
            IApprovalRepository repository)
        {
            _repository = repository;
        }

        public async Task<long> CreateAsync(
            ApprovalDto dto)
        {
            var approval = new Approval
            {
                EncroachmentId =
                    dto.EncroachmentId,

                Status =
                    dto.Status,

                RejectReason =
                    dto.RejectReason,

                ActionDate =
                    DateTime.UtcNow
            };

            var result =
                await _repository
                    .CreateAsync(approval);

            return result.Id;
        }

        public async Task<List<Approval>>
            GetAllAsync()
        {
            return await _repository
                .GetAllAsync();
        }

        public async Task UpdateStatusAsync(
    long id,
    UpdateApprovalDto dto)
        {
            var approval =
                await _repository
                    .GetByIdAsync(id);

            if (approval == null)
                return;

            approval.Status =
                dto.Status;

            approval.RejectReason =
                dto.RejectReason;

            await _repository
                .UpdateAsync(
                    approval);
        }
    }
}