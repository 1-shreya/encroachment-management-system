


using Microsoft.EntityFrameworkCore;
using EMSBackend.Data;

using EMSBackend.Services.Interfaces;
using EMSBackend.Repositories;
using EMSBackend.Services;
using EMSBackend.Repositories.Interfaces;


var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


//builder.Services.AddDbContext<AppDbContext>(options =>
// options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection")));
// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy => policy.AllowAnyOrigin()
                        .AllowAnyHeader()
                        .AllowAnyMethod());
});
builder.Services.AddScoped<EncroachmentService>();
builder.Services.AddScoped<EncroachmentRepository>();
builder.Services.AddScoped<SeizedItemRepository>();
builder.Services.AddScoped<SeizedItemService>();
builder.Services.AddScoped<ReleaseItemRepository>();
builder.Services.AddScoped<ReleaseItemService>();
builder.Services.AddScoped<IPaymentRepository, PaymentRepository>();
builder.Services.AddScoped<PaymentService>();
builder.Services.AddScoped<IShiftRepository, ShiftRepository>();
builder.Services.AddScoped<IShiftService, ShiftService>();
builder.Services.AddScoped<IEncroachmentActionRepository, EncroachmentActionRepository>();
builder.Services.AddScoped<IEncroachmentActionService, EncroachmentActionService>();
builder.Services.AddScoped<IShiftAssignmentRepository, ShiftAssignmentRepository>();
builder.Services.AddScoped< IReportsRepository,ReportsRepository>();

builder.Services.AddScoped<IReportsService,ReportsService>();

builder.Services.AddScoped<IShiftAssignmentService, ShiftAssignmentService>();
builder.Services.AddScoped<IApprovalRepository, ApprovalRepository>();

builder.Services.AddScoped< IApprovalService,ApprovalService>();

    builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();

builder.Services.AddScoped<IEmployeeService, EmployeeService>();

builder.Services.AddScoped<IShiftAssignmentEmployeeRepository,ShiftAssignmentEmployeeRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{

    app.UseSwagger();
    app.UseSwaggerUI();
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("AllowAll");
app.MapControllers();

app.Run();
