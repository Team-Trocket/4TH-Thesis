<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class CoordinatorController extends Controller
{
    // Get all coordinator accounts
    public function index()
    {
        $coordinators = User::with('department')
            ->where('role', 'coordinator')
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'email',
                'role',
                'department_id',
                'created_at',
            ]);

        return response()->json([
            'coordinators' => $coordinators,
        ]);
    }

    // Create a coordinator account
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:6'],
            'department_id' => ['required', 'integer', 'exists:departments,id'],
        ]);

        $coordinator = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
            'role' => 'coordinator',
            'department_id' => $validated['department_id'],
        ]);

        $coordinator->load('department');

        return response()->json([
            'message' => 'Coordinator account created successfully.',
            'coordinator' => $coordinator->only([
                'id',
                'name',
                'email',
                'role',
                'department_id',
            ]) + [
                'department' => $coordinator->department,
            ],
        ], 201);
    }
}
