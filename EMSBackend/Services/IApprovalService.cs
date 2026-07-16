using EMSBackend.DTO;
using EMSBackend.Models;

namespace EMSBackend.Services.Interfaces
{
    public interface IApprovalService
    {
        Task<long> CreateAsync(
            ApprovalDto dto);

        Task<List<Approval>>
            GetAllAsync();

            Task UpdateStatusAsync(
    long id,
    UpdateApprovalDto dto);
    }
}