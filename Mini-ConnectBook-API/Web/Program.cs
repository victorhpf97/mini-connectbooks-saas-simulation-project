using Application.Services;
using Domain.Interfaces;
using Infrastructure.Db;
using Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

// CORS Configuration
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

// Controllers + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// SQLite
var connectionString = "Data Source=connectbooks.db";
builder.Services.AddSingleton(new DbConnectionFactory(connectionString));
builder.Services.AddScoped<IMarketplaceDataRepository>(sp =>
    new MarketplaceDataRepository(sp.GetRequiredService<DbConnectionFactory>().CreateConnection()));

// Services
builder.Services.AddScoped<MarketplaceService>();
builder.Services.AddScoped<QuickBooksIntegrationService>();
builder.Services.AddHttpClient("QuickBooksMock", (sp, client) =>
{
    var cfg = sp.GetRequiredService<IConfiguration>();
    client.BaseAddress = new Uri(cfg["QuickBooksMock:BaseUrl"]!);
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS
app.UseCors();

app.UseHttpsRedirection();

// 👇 sem isso, o Swagger fica vazio
app.MapControllers();

app.Run();
