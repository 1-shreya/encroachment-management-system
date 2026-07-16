using EMSBackend.Data;
using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;

using System.Linq;
namespace EMSBackend.Repositories
{
    public class EncroachmentRepository : IEncroachmentRepository
    {
        private readonly AppDbContext _context;

        public EncroachmentRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Encroachment>> GetAllAsync()
        {
            return await _context.Encroachments.ToListAsync();
        }

        public async Task<Encroachment?> GetByIdAsync(int id)
        {
            return await _context.Encroachments.FindAsync(id);
        }

        public async Task AddAsync(Encroachment encroachment)
        {
            await _context.Encroachments.AddAsync(encroachment);
        }

        public void Update(Encroachment encroachment)
        {
            _context.Encroachments.Update(encroachment);
        }

        public void Delete(Encroachment encroachment)
        {
            _context.Encroachments.Remove(encroachment);
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<List<Encroachment>> SearchByCitizenNameAsync(string citizenName)
        {
            return await _context.Encroachments.Where
            (x => EF.Functions.ILike(x.CitizenName,$"%{citizenName}%")).ToListAsync();
        }

        public async Task<Encroachment?> SearchByAadharAsync(string aadharNumber)
        {
            return await _context.Encroachments
                .FirstOrDefaultAsync(x => x.AadharNumber == aadharNumber);
        }
        public async Task<Encroachment?> SearchByMobileAsync(string mobileNumber)
        {
            return await _context.Encroachments
                .FirstOrDefaultAsync(x => x.MobileNumber == mobileNumber);
        }
        public async Task<int> GetSeizureCountByAadharAsync(string aadharNumber)
        {
            return await _context.Encroachments
                .CountAsync(x => x.AadharNumber == aadharNumber);
        }
        public async Task<int> GetTotalEncroachmentsAsync()
        {
            return await _context.Encroachments.CountAsync();
        }

        public async Task<int> GetPendingCasesAsync()
        {
            return await _context.Encroachments
                .CountAsync(x => x.Status == "Pending");
        }

        public async Task<int> GetResolvedCasesAsync()
        {
            return await _context.Encroachments
                .CountAsync(x => x.Status == "Resolved");
        }

        public async Task<int> GetApprovedCasesAsync()
        {
            return await _context.Encroachments.CountAsync(x => x.Status == "Approved");
        }

        public async Task<int> GetReleasedCasesAsync()
        {
            return await _context.Encroachments.CountAsync(x => x.Status == "Released");
        }

        public async Task<int> GetClosedCasesAsync()
        {
            return await _context.Encroachments.CountAsync(x => x.Status == "Closed");
        }
        public async Task<int> GetTotalReleaseRequestsAsync()
        {
            return await _context.ReleaseItems.CountAsync();
        }

        public async Task<int> GetPendingReleasesAsync()
        {
            return await _context.ReleaseItems
                .CountAsync(x => x.ReleaseStatus == "Pending");
        }

        public async Task<int> GetReleasedItemsAsync()
        {
            return await _context.ReleaseItems
                .CountAsync(x => x.ReleaseStatus == "Released");
        }
        public async Task<decimal> GetTotalFineCollectedAsync()
        {
            return await _context.Payments
                .SumAsync(x => (decimal?)x.Amount) ?? 0;
        }
    }
}