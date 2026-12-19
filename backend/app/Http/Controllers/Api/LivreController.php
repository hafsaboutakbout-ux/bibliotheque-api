<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    // GET /api/livres : liste de tous les livres
    public function index(): JsonResponse
    {
        return response()->json(Livre::all(), 200);
    }

    // GET /api/livres/{id} : un livre par son identifiant
    public function show(string $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        return response()->json($livre, 200);
    }

    // POST /api/livres : création d'un livre
    public function store(Request $request): JsonResponse
    {
        $donnees = $request->validate([
            'titre'    => 'required|string|max:255',
            'auteur'   => 'required|string|max:150',
            'prix'     => 'required|numeric|min:0',
            'quantite' => 'required|integer|min:0',
        ]);

        $livre = Livre::create($donnees);

        return response()->json($livre, 201);
    }

    public function update(Request $request, string $id)
    {
        //
    }
  public function destroy(string $id)
    {
        //
    }
}