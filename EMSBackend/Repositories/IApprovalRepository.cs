using EMSBackend.Models;

namespace EMSBackend.Repositories
{
    public interface IApprovalRepository
    {
        Task<Approval> CreateAsync(
            Approval approval);

        Task<List<Approval>> GetAllAsync();

        Task<Approval?> GetByIdAsync(
            long id);

        Task UpdateAsync(
            Approval approval);
    }
}