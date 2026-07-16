using EMSBackend.DTO;

namespace EMSBackend.Services.Interfaces
{
    public interface IReportsService
    {
        Task<DashboardReportDto>
            GetDashboardReportAsync();
    }
}