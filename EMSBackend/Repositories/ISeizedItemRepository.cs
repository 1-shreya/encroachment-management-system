using EMSBackend.Models;

namespace EMSBackend.Repositories
{
    public interface ISeizedItemRepository
    {
        Task AddAsync(SeizedItem item);

        Task<List<SeizedItem>> GetByEncroachmentIdAsync(int encroachmentId);

        Task SaveAsync();
    }
}