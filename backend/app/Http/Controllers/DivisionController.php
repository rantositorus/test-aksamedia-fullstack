<?php

namespace App\Http\Controllers;

use App\Http\Resources\DivisionResource;
use App\Models\Division;
use Illuminate\Http\Request;

class DivisionController extends Controller
{
    public function index(Request $request)
    {
        $divisions = Division::when(
            $request->name,
            fn($q) => $q->where('name', 'like', "%{$request->name}%")
        )->paginate(10);

        return response()->json([
            'status' => 'success',
            'message' => 'Get Division success',
            'data' => [
                'divisions' => DivisionResource::collection($divisions),
            ],
            'pagination' => collect($divisions)->except('data'),
        ]);
    }
}
