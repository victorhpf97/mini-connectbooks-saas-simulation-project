using Dapper;
using Domain.Entities;
using Domain.Interfaces;
using System.Data;

namespace Infrastructure.Repositories
{
    public class MarketplaceImportRepository : IMarketplaceImportRepository
    {
        private readonly IDbConnection _connection;

        public MarketplaceImportRepository(IDbConnection connection)
        {
            _connection = connection;
        }

        public async Task<int> InsertAsync(MarketplaceImport data)
        {
            var query = @"INSERT INTO MarketplaceImport (MarketplaceName, TotalSales, TotalFees, NetRevenue, ImportDate)
                          VALUES (@MarketplaceName, @TotalSales, @TotalFees, @NetRevenue, @ImportDate);
                          SELECT last_insert_rowid();";

            return await _connection.ExecuteScalarAsync<int>(query, data);
        }

        public async Task<IEnumerable<MarketplaceImport>> GetAllAsync()
        {
            var query = "SELECT * FROM MarketplaceImport";
            return await _connection.QueryAsync<MarketplaceImport>(query);
        }

        public async Task ClearAsync()
        {
            var query = "DELETE FROM MarketplaceImport";
            await _connection.ExecuteAsync(query);
        }
    }
}
