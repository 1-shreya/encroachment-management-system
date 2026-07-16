using EMSBackend.Data;
using EMSBackend.DTO;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Repositories
{
    public class ReportsRepository
        : IReportsRepository
    {
        private readonly AppDbContext _context;

        public ReportsRepository(
            AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardReportDto>
            GetDashboardReportAsync()
        {
            return new DashboardReportDto
            {
                TotalEncroachments =
                    await _context.Encroachments
                        .CountAsync(),

                ApprovedCases =
                    await _context.Approvals
                        .CountAsync(x =>
                            x.Status == "Approved"),

                RejectedCases =
                    await _context.Approvals
                        .CountAsync(x =>
                            x.Status == "Rejected"),

                PendingCases =
                    await _context.Approvals
                        .CountAsync(x =>
                            x.Status == "Pending"),

                TotalFineCollected = 0
            };
        }
    }
}