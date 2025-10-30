using System.Diagnostics;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using Application.DTOs;

namespace Application.Services
{
    public class QuickBooksIntegrationService
    {
        private readonly IHttpClientFactory _httpClientFactory;

        public QuickBooksIntegrationService(IHttpClientFactory httpClientFactory)
        {
            _httpClientFactory = httpClientFactory;
        }

        public async Task<bool> SendToQuickBooksAsync(QuickBooksPackageDto package)
        {
            var client = _httpClientFactory.CreateClient("QuickBooksMock");
            
            var response = await client.PostAsJsonAsync("/api/Packages", package);

            return response.IsSuccessStatusCode;
        }
    }
}
