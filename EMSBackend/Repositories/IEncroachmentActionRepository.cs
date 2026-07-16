using EMSBackend.Models;

namespace EMSBackend.Repositories.Interfaces
{
    public interface IEncroachmentActionRepository
    {
        Task<EncroachmentAction> CreateAsync(EncroachmentAction action);

        Task<List<EncroachmentAction>> GetAllAsync();

        Task<EncroachmentAction?> GetByIdAsync(long id);
    }
}