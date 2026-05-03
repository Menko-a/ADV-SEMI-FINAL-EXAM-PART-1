import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  useWindowDimensions,
} from 'react-native';

const GRID_SIZE = 10; // Default grid size

const IndexPadder = ({ value }: { value: number }) => (
  <Text style={styles.cellText}>{value.toString().padStart(2, '0')}</Text>
);

const NumberGrid: React.FC = () => {
  const [selectedNumber, setSelectedNumber] = useState<number | null>(43);
  const [gridSize, setGridSize] = useState<string>('10');
  const window = useWindowDimensions();
  const size = parseInt(gridSize, 10) || GRID_SIZE; // Fallback for invalid input
  const totalCells = size * size;
  const cellSize = Math.min((window.width - 48) / size - 2, 48); // Dynamic size, responsive

  const getAdjacentIndices = (index: number | null): number[] => {
    if (index === null) return [];
    const row = Math.floor(index / size);
    const col = index % size;
    const adjacents: number[] = [];

    // Adjacent cells logic: check for valid bounds in all 8 directions
    const checkAndAdd = (r: number, c: number) => {
      if (
        r >= 0 &&
        r < size &&
        c >= 0 &&
        c < size &&
        (r !== row || c !== col)
      ) {
        adjacents.push(r * size + c);
      }
    };

    checkAndAdd(row - 1, col - 1);
    checkAndAdd(row - 1, col);
    checkAndAdd(row - 1, col + 1);
    checkAndAdd(row, col - 1);
    checkAndAdd(row, col + 1);
    checkAndAdd(row + 1, col - 1);
    checkAndAdd(row + 1, col);
    checkAndAdd(row + 1, col + 1);

    return adjacents.sort((a, b) => a - b);
  };

  const adjacentIndices = getAdjacentIndices(selectedNumber);

  const renderItem = ({ item, index }: { item: number; index: number }) => (
    <TouchableOpacity
      style={[
        styles.cell,
        {
          width: cellSize,
          height: cellSize,
          backgroundColor: index === selectedNumber ? '#1E90FF' : '#fff',
        },
      ]}
      onPress={() => setSelectedNumber(index)}
    >
      <IndexPadder value={index} />
    </TouchableOpacity>
  );

  const regenerate = () => {
    const randomIndex = Math.floor(Math.random() * totalCells);
    setSelectedNumber(randomIndex);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Number Grid App</Text>
      </View>
      <View style={styles.main}>
        <FlatList
          data={Array.from({ length: totalCells }, (_, i) => i)}
          renderItem={renderItem}
          keyExtractor={item => item.toString()}
          numColumns={size}
          key={`grid_${size}`} // Forces fresh render when size changes
          contentContainerStyle={[styles.grid, { paddingHorizontal: 12 }]}
          columnWrapperStyle={styles.row}
        />

        <Text style={styles.infoText}>
          selected ={' '}
          {selectedNumber !== null
            ? selectedNumber?.toString().padStart(2, '0')
            : 'None'}
        </Text>
        <Text style={styles.adjacentText}>
          {adjacentIndices.length > 0
            ? adjacentIndices.map(i => i.toString().padStart(2, '0')).join(', ')
            : 'None'}
        </Text>

        <Text style={styles.inputText}>
          Enter the number of Rows and Columns (1-20):
        </Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={gridSize}
          onChangeText={setGridSize}
          maxLength={2}
          placeholder="e.g. 10"
        />
        <TouchableOpacity style={styles.button} onPress={regenerate}>
          <Text style={styles.buttonText}>REGENERATE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 56,
    backgroundColor: '#fff',
    elevation: 2,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  main: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 24,
    alignItems: 'center',
  },
  grid: {
    alignItems: 'center',
    marginBottom: 24,
  },
  row: {
    justifyContent: 'space-around',
  },
  cell: {
    borderWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
    borderRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cellText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  infoText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  adjacentText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
    fontFamily: 'monospace',
  },
  inputText: {
    fontSize: 16,
    marginTop: 16,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: '100%',
    paddingHorizontal: 12,
    marginTop: 8,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#1E90FF',
    borderRadius: 8,
    width: '100%',
    height: 48,
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default NumberGrid;
