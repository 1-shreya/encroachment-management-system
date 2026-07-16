using EMSBackend.Data;
using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class SeizedItemRepository : ISeizedItemRepository
    {
        private readonly AppDbContext _context;

        public SeizedItemRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(SeizedItem item)
        {
            await _context.SeizedItems.AddAsync(item);
        }

        public async Task<List<SeizedItem>> GetByEncroachmentIdAsync(int encroachmentId)
        {
            return await _context.SeizedItems
                .Where(x => x.EncroachmentId == encroachmentId)
                .ToListAsync();
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}