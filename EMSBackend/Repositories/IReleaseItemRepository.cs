using EMSBackend.Models;

namespace EMSBackend.Repositories
{
    public interface IReleaseItemRepository
    {
        Task AddAsync(ReleaseItem item);

        Task SaveAsync();
         Task<ReleaseItem?> GetByIdAsync(int id);
    }
}