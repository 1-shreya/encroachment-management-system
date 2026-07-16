using EMSBackend.Data;
using EMSBackend.Models;

namespace EMSBackend.Repositories
{
    public class ReleaseItemRepository : IReleaseItemRepository
    {
        private readonly AppDbContext _context;

        public ReleaseItemRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(ReleaseItem item)
        {
            await _context.ReleaseItems.AddAsync(item);
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
        public async Task<ReleaseItem?> GetByIdAsync(int id)
        {
            return await _context.ReleaseItems.FindAsync(id);
        }
    }
}