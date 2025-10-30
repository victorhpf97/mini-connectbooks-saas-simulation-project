using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services
{
    public class MarketplaceService
    {
        private readonly IMarketplaceDataRepository _repository;

        public MarketplaceService(IMarketplaceDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<MarketplaceData>> GetAllAsync()
        {
            return await _repository.GetAllAsync();
        }

        public async Task<int> AddAsync(MarketplaceData data)
        {
            return await _repository.InsertAsync(data);
        }

        public async Task ClearDataAsync()
        {
            await _repository.ClearAsync();
        }

        
    }
}