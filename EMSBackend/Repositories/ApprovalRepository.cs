using EMSBackend.Data;
using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class ApprovalRepository : IApprovalRepository
    {
        private readonly AppDbContext _context;

        public ApprovalRepository(
            AppDbContext context)
        {
            _context = context;
        }

        public async Task<Approval> CreateAsync(
            Approval approval)
        {
            await _context.Approvals.AddAsync(
                approval);

            await _context.SaveChangesAsync();

            return approval;
        }

        public async Task<List<Approval>>
            GetAllAsync()
        {
            return await _context.Approvals
                .ToListAsync();
        }

        public async Task<Approval?> GetByIdAsync(long id)
        {
            return await _context.Approvals
                .FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task UpdateAsync(
            Approval approval)
        {
            _context.Approvals.Update(
                approval);

            await _context.SaveChangesAsync();
        }


        
    }
}