<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEmploymentRequest;
use App\Http\Requests\UpdateEmploymentRequest;
use App\Http\Resources\EmployeeResource;
use App\Models\Employee;
use Illuminate\Http\Request;

class EmployeeController extends Controller
{
    public function index(Request $request)
    {
        $employees = Employee::with('division')
            ->when($request->name, fn($q) => $q->where('name', 'like', "%{$request->name}%"))
            ->when($request->division_id, fn($q) => $q->where('division_id', $request->division_id))
            ->paginate(10);

        return response()->json([
            'status' => 'success',
            'message' => 'Get employees, success',
            'data' => [
                'employees' => EmployeeResource::collection($employees),
            ],
            'pagination' => collect($employees)->except('data'),
        ]);
    }

    public function store(StoreEmploymentRequest $request)
    {
        $path = $request->file('image')->store('employess', 'public');

        Employee::create([
            'image' => asset("storage/{$path}"),
            'name' => $request->name,
            'phone' => $request->phone,
            'division_id' => $request->division,
            'position' => $request->position,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Employee created',
        ]);
    }

    public function update(UpdateEmploymentRequest $request, Employee $employee)
    {
        if ($request->hasFile('image')) {
            $employee->image = asset(
                'storage/' . $request->file('image')->store('employees', 'public')
            );
        }

        $employee->update([
            'name' => $request->name ?? $employee->name,
            'phone' => $request->phone ?? $employee->phone,
            'division_id' => $request->division ?? $employee->division_id,
            'position' => $request->position ?? $employee->position,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Employee updated',
        ]);
    }

    public function destroy(Employee $employee)
    {
        $employee->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Employee deleted',
        ]);
    }
}
