using Domain.Entities;

namespace Domain.Interfaces
{
    public interface IQuickBooksIntegrationRepository
    {
        Task<int> CreateIntegrationAsync(int marketplaceDataId, DateTime when);
        Task<IEnumerable<QuickBooksIntegration>> GetAllAsync();
        Task UpdateStatusAsync(int integrationId, string status);
    }
}
