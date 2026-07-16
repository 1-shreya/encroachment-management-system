using EMSBackend.Data;
using EMSBackend.Models;
using EMSBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class EncroachmentActionRepository : IEncroachmentActionRepository
    {
        private readonly AppDbContext _context;

        public EncroachmentActionRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<EncroachmentAction> CreateAsync(EncroachmentAction action)
        {
            await _context.EncroachmentActions.AddAsync(action);
            await _context.SaveChangesAsync();

            return action;
        }

        public async Task<List<EncroachmentAction>> GetAllAsync()
        {
            return await _context.EncroachmentActions.ToListAsync();
        }

        public async Task<EncroachmentAction?> GetByIdAsync(long id)
        {
            return await _context.EncroachmentActions
                .FirstOrDefaultAsync(x => x.Id == id);
        }
    }
}