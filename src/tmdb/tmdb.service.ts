import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import * as dotnev from 'dotenv';

dotnev.config();

@Injectable()
export class TmdbService {
    private readonly baseUrl = 'https://api.themoviedb.org/3';

    private readonly headers = {
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
        Accept: 'application/json'
    };

    async getMovie(movieId: number) {
        try {
            const res = await fetch(`${this.baseUrl}/movie/${movieId}`, {
                headers: this.headers
            });

            if(!res.ok) {
                throw new BadRequestException('Kunde inte hämta film från TMDB');
            }

            const data = await res.json();

            return data;
        } catch (error) {
            if(error instanceof BadRequestException) throw error;
            
            throw new InternalServerErrorException('Fel vid hämtning av filmdata');
        }
    }

    async searchMovies(query: string) {
        try {
            const res = await fetch(`${this.baseUrl}/search/movie?query=${encodeURIComponent(query)}`, {
                headers: this.headers
            });

            if(!res.ok) {
                throw new BadRequestException('Kunde inte söka filmer');
            }

            const data = await res.json();

            return data;
        } catch (error) {
            if(error instanceof BadRequestException) throw error;
            
            throw new InternalServerErrorException('Fel vid filmsökning');
        }
    }
}
