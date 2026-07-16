using EMSBackend.DTO;

namespace EMSBackend.Repositories
{
    public interface IReportsRepository
    {
        Task<DashboardReportDto>
            GetDashboardReportAsync();
    }
}